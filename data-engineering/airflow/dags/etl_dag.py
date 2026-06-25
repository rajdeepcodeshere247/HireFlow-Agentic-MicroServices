from datetime import datetime, timedelta
from airflow import DAG
from airflow.operators.python import PythonOperator

default_args = {
    "owner": "hireflow_data_team",
    "depends_on_past": False,
    "start_date": datetime(2025, 1, 1),
    "email_on_failure": False,
    "retries": 1,
    "retry_delay": timedelta(minutes=5),
}

def extract_raw_resume_data():
    print("Extracting candidate PDFs from S3 bucket...")

def load_to_snowflake():
    print("Loading cleaned applicant logs to Snowflake Data Warehouse stage...")

with DAG(
    "candidate_sync_etl",
    default_args=default_args,
    description="Sync ATS profiles and video interview transcript metadata to Snowflake",
    schedule_interval=timedelta(days=1),
    catchup=False,
) as dag:
    
    extract_task = PythonOperator(
        task_id="extract_raw_resumes",
        python_callable=extract_raw_resume_data,
    )
    
    load_task = PythonOperator(
        task_id="load_snowflake",
        python_callable=load_to_snowflake,
    )
    
    extract_task >> load_task
