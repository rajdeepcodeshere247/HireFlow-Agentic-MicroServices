from pyflink.common import WatermarkStrategy, Encoder, Types
from pyflink.datastream import StreamExecutionEnvironment
from pyflink.datastream.connectors.kafka import KafkaSource, KafkaOffsetsInitializer

def run_flink_pipeline():
    env = StreamExecutionEnvironment.get_execution_environment()
    env.set_parallelism(1)
    
    # Configure Kafka Source for telemetry stream
    kafka_source = KafkaSource.builder() \
        .set_bootstrap_servers("localhost:9092") \
        .set_topics("candidate-events") \
        .set_group_id("flink-telemetry-group") \
        .set_starting_offsets(KafkaOffsetsInitializer.earliest()) \
        .set_value_only_deserializer(Types.STRING()) \
        .build()
        
    ds = env.from_source(kafka_source, WatermarkStrategy.no_watermarks(), "Kafka Telemetry Source")
    
    # Run maps/filters for high sentiment thresholds
    ds.filter(lambda msg: "ats-match" in msg) \
      .print()
      
    env.execute("Flink-HireFlow-Telemetry-Processor")

if __name__ == "__main__":
    run_flink_pipeline()
