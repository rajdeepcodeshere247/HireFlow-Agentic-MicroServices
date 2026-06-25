import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "hireflow-recruitment-processor",
  brokers: process.env.KAFKA_BROKERS ? process.env.KAFKA_BROKERS.split(",") : ["localhost:9092"],
});

export const runConsumer = async () => {
  const consumer = kafka.consumer({ groupId: "ats-processor-group" });
  await consumer.connect();
  await consumer.subscribe({ topic: "candidate-events", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      if (!message.value) return;
      const event = JSON.parse(message.value.toString());
      console.log(`[Kafka Consumer] Processed event ${event.eventType} for candidate ${event.candidateId}`);
      // Perform automated resume ranking and vector search mapping here
    },
  });
};
