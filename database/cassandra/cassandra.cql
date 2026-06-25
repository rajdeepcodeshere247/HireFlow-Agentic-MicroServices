CREATE KEYSPACE hireflow_analytics WITH replication = {
  'class': 'SimpleStrategy',
  'replication_factor': 3
};

USE hireflow_analytics;

CREATE TABLE interview_raw_telemetry (
  session_id uuid,
  packet_id timeuuid,
  interviewer_id text,
  candidate_id text,
  pacing_wpm double,
  sentiment_score double,
  voice_amplitude double,
  text_chunk text,
  PRIMARY KEY (session_id, packet_id)
) WITH CLUSTERING ORDER BY (packet_id DESC);

CREATE TABLE candidate_system_performance (
  candidate_id text,
  assessment_id text,
  execution_date date,
  cpu_cycles bigint,
  memory_bytes bigint,
  io_wait_ms double,
  PRIMARY KEY (candidate_id, assessment_id)
);
