import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import {
  brokerProfilesTable, usersTable, chatRoomsTable, chatRoomMembersTable,
  chatMessagesTable, transactionsTable
} from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();
const DEMO_USER_ID = 1;

async function enrichBroker(broker: any, userId: number) {
  const rooms = await db
    .select()
    .from(chatRoomsTable)
    .where(eq(chatRoomsTable.brokerId, broker.id));

  const memberRows = await db
    .select({ roomId: chatRoomMembersTable.roomId })
    .from(chatRoomMembersTable)
    .where(eq(chatRoomMembersTable.userId, userId));

  const memberRoomIds = new Set(memberRows.map((m) => m.roomId));

  const enrichedRooms = rooms.map((r) => ({
    id: r.id,
    brokerId: r.brokerId,
    brokerName: broker.displayName,
    brokerAvatar: broker.avatarUrl ?? null,
    name: r.name,
    description: r.description,
    monthlyFee: Number(r.monthlyFee),
    memberCount: r.memberCount,
    isMember: memberRoomIds.has(r.id),
    isLiveNow: r.isLiveNow,
    lastActivity: new Date().toISOString(),
  }));

  return {
    id: broker.id,
    userId: broker.userId,
    displayName: broker.displayName,
    avatarUrl: broker.avatarUrl ?? null,
    firm: broker.firm,
    certificationNumber: broker.certificationNumber,
    specialization: broker.specialization as string[],
    rating: Number(broker.rating),
    totalFollowers: broker.totalFollowers,
    successRate: Number(broker.successRate),
    isVerified: broker.isVerified,
    bio: broker.bio,
    chatRooms: enrichedRooms,
  };
}

router.get("/brokers", async (req, res) => {
  try {
    const brokers = await db
      .select({
        id: brokerProfilesTable.id,
        userId: brokerProfilesTable.userId,
        displayName: usersTable.displayName,
        avatarUrl: usersTable.avatarUrl,
        firm: brokerProfilesTable.firm,
        certificationNumber: brokerProfilesTable.certificationNumber,
        specialization: brokerProfilesTable.specialization,
        rating: brokerProfilesTable.rating,
        totalFollowers: brokerProfilesTable.totalFollowers,
        successRate: brokerProfilesTable.successRate,
        isVerified: brokerProfilesTable.isVerified,
        bio: brokerProfilesTable.bio,
      })
      .from(brokerProfilesTable)
      .leftJoin(usersTable, eq(brokerProfilesTable.userId, usersTable.id));

    const enriched = await Promise.all(brokers.map((b) => enrichBroker(b, DEMO_USER_ID)));
    res.json({ brokers: enriched });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch brokers" });
  }
});

router.get("/brokers/:brokerId", async (req, res) => {
  try {
    const brokerId = Number(req.params.brokerId);
    const [broker] = await db
      .select({
        id: brokerProfilesTable.id,
        userId: brokerProfilesTable.userId,
        displayName: usersTable.displayName,
        avatarUrl: usersTable.avatarUrl,
        firm: brokerProfilesTable.firm,
        certificationNumber: brokerProfilesTable.certificationNumber,
        specialization: brokerProfilesTable.specialization,
        rating: brokerProfilesTable.rating,
        totalFollowers: brokerProfilesTable.totalFollowers,
        successRate: brokerProfilesTable.successRate,
        isVerified: brokerProfilesTable.isVerified,
        bio: brokerProfilesTable.bio,
      })
      .from(brokerProfilesTable)
      .leftJoin(usersTable, eq(brokerProfilesTable.userId, usersTable.id))
      .where(eq(brokerProfilesTable.id, brokerId));

    if (!broker) return res.status(404).json({ error: "Broker not found" });
    const enriched = await enrichBroker(broker, DEMO_USER_ID);
    res.json(enriched);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch broker" });
  }
});

router.get("/brokers/rooms", async (req, res) => {
  try {
    const rooms = await db
      .select({
        id: chatRoomsTable.id,
        brokerId: chatRoomsTable.brokerId,
        brokerName: usersTable.displayName,
        brokerAvatar: usersTable.avatarUrl,
        name: chatRoomsTable.name,
        description: chatRoomsTable.description,
        monthlyFee: chatRoomsTable.monthlyFee,
        memberCount: chatRoomsTable.memberCount,
        isLiveNow: chatRoomsTable.isLiveNow,
        createdAt: chatRoomsTable.createdAt,
      })
      .from(chatRoomsTable)
      .leftJoin(brokerProfilesTable, eq(chatRoomsTable.brokerId, brokerProfilesTable.id))
      .leftJoin(usersTable, eq(brokerProfilesTable.userId, usersTable.id));

    const memberRows = await db
      .select({ roomId: chatRoomMembersTable.roomId })
      .from(chatRoomMembersTable)
      .where(eq(chatRoomMembersTable.userId, DEMO_USER_ID));

    const memberRoomIds = new Set(memberRows.map((m) => m.roomId));

    const result = rooms.map((r) => ({
      ...r,
      brokerName: r.brokerName ?? "Broker",
      brokerAvatar: r.brokerAvatar ?? null,
      monthlyFee: Number(r.monthlyFee),
      isMember: memberRoomIds.has(r.id),
      lastActivity: r.createdAt.toISOString(),
    }));

    res.json({ rooms: result });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch rooms" });
  }
});

router.post("/brokers/rooms/:roomId/join", async (req, res) => {
  try {
    const roomId = Number(req.params.roomId);
    const [room] = await db.select().from(chatRoomsTable).where(eq(chatRoomsTable.id, roomId));
    if (!room) return res.status(404).json({ error: "Room not found" });

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, DEMO_USER_ID));
    const balance = Number(user?.walletBalance ?? 0);
    const fee = Number(room.monthlyFee);

    if (balance < fee) {
      return res.status(400).json({ error: "Insufficient balance" });
    }

    const newBalance = balance - fee;
    await db.update(usersTable).set({ walletBalance: String(newBalance) }).where(eq(usersTable.id, DEMO_USER_ID));
    await db.insert(chatRoomMembersTable).values({ roomId, userId: DEMO_USER_ID });
    await db.update(chatRoomsTable).set({ memberCount: room.memberCount + 1 }).where(eq(chatRoomsTable.id, roomId));

    await db.insert(transactionsTable).values({
      userId: DEMO_USER_ID,
      type: "chat_room_fee",
      amount: String(fee),
      description: `Joined ${room.name}`,
      status: "completed",
    });

    res.json({ success: true, message: "Joined room successfully", newBalance });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to join room" });
  }
});

router.get("/brokers/rooms/:roomId/messages", async (req, res) => {
  try {
    const roomId = Number(req.params.roomId);
    const messages = await db
      .select({
        id: chatMessagesTable.id,
        roomId: chatMessagesTable.roomId,
        authorId: chatMessagesTable.authorId,
        authorName: usersTable.displayName,
        authorAvatar: usersTable.avatarUrl,
        content: chatMessagesTable.content,
        ticker: chatMessagesTable.ticker,
        attachedChart: chatMessagesTable.attachedChart,
        createdAt: chatMessagesTable.createdAt,
      })
      .from(chatMessagesTable)
      .leftJoin(usersTable, eq(chatMessagesTable.authorId, usersTable.id))
      .where(eq(chatMessagesTable.roomId, roomId))
      .orderBy(desc(chatMessagesTable.createdAt))
      .limit(50);

    const brokerIds = await db
      .select({ userId: brokerProfilesTable.userId })
      .from(brokerProfilesTable);
    const brokerUserIds = new Set(brokerIds.map((b) => b.userId));

    const result = messages.map((m) => ({
      ...m,
      authorName: m.authorName ?? "User",
      authorAvatar: m.authorAvatar ?? null,
      isBroker: brokerUserIds.has(m.authorId),
      createdAt: m.createdAt.toISOString(),
    }));

    res.json({ messages: result.reverse() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export default router;
