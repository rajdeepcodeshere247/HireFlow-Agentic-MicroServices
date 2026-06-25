import { connect, JSONCodec, NatsConnection } from "nats";

let natsConn: NatsConnection | null = null;

export const connectNats = async (): Promise<NatsConnection> => {
  if (!natsConn) {
    natsConn = await connect({ servers: process.env.NATS_URL || "nats://localhost:4222" });
  }
  return natsConn;
};

export const publishToJetStream = async (subject: string, data: any) => {
  const nc = await connectNats();
  const jsm = await nc.jetstreamManager();
  
  // Ensure stream exists
  await jsm.streams.add({ name: "HIREFLOW_STREAM", subjects: ["hireflow.*"] });
  
  const js = nc.jetstream();
  const jc = JSONCodec();
  await js.publish(subject, jc.encode(data));
};
