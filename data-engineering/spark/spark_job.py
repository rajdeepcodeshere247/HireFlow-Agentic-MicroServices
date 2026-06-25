import sys
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, when

if __name__ == "__main__":
    spark = SparkSession.builder \
        .appName("HireFlowCandidateScoringAggregation") \
        .config("spark.serializer", "org.apache.spark.serializer.KryoSerializer") \
        .getOrCreate()
        
    # Read metrics stream
    df = spark.read.format("delta").load("s3a://hireflow-lakehouse/raw/interviews/")
    
    # Aggregate and compute weighted pacing and sentiment analysis
    aggregated_df = df.groupBy("candidate_id") \
        .agg(
            {"pacing_wpm": "avg", "sentiment_score": "avg", "voice_amplitude": "max"}
        ) \
        .withColumnRenamed("avg(pacing_wpm)", "avg_pacing") \
        .withColumnRenamed("avg(sentiment_score)", "avg_sentiment") \
        .withColumnRenamed("max(voice_amplitude)", "peak_volume")
        
    # Write aggregated metrics to Delta Lake curated zone
    aggregated_df.write.format("delta").mode("overwrite").save("s3a://hireflow-lakehouse/curated/metrics/")
    spark.stop()
