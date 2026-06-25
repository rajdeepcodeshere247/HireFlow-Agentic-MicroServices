import { Kafka, Producer } from "kafkajs";

const kafka = new Kafka({
  clientId: "hireflow-recruitment-aggregator",
  brokers: process.env.KAFKA_BROKERS ? process.env.KAFKA_BROKERS.split(",") : ["localhost:9092"],
});

let producer: Producer | null = null;

export const getKafkaProducer = async (): Promise<Producer> => {
  if (!producer) {
    producer = kafka.producer();
    await producer.connect();
  }
  return producer;
};

export const emitCandidateEvent = async (eventType: string, candidateId: string, payload: any) => {
  const p = await getKafkaProducer();
  await p.send({
    topic: "candidate-events",
    messages: [
      {
        key: candidateId,
        value: JSON.stringify({
          eventType,
          candidateId,
          timestamp: new Date().toISOString(),
          data: payload,
        }),
      },
    ],
  });
};
