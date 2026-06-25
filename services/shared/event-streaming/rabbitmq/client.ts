import amqp, { Channel, Connection } from "amqplib";

let connection: Connection | null = null;
let channel: Channel | null = null;

export const getRabbitMQChannel = async (): Promise<Channel> => {
  if (!channel) {
    connection = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost:5672");
    channel = await connection.createChannel();
    await channel.assertExchange("hireflow-exchange", "topic", { durable: true });
  }
  return channel;
};

export const publishToRabbit = async (routingKey: string, message: any) => {
  const ch = await getRabbitMQChannel();
  ch.publish(
    "hireflow-exchange",
    routingKey,
    Buffer.from(JSON.stringify(message)),
    { persistent: true }
  );
};
