from crewai import Agent, Crew, Process, Task
from langchain.llms import OpenAI

# Initialize agents for recruiter automation
llm = OpenAI(model_name="gpt-4o", temperature=0.2)

resume_scanner_agent = Agent(
    role="ATS Resume Analyzer",
    goal="Extract technical stack skills and compare with job specifications",
    backstory="You are an expert ATS screening system identifying technical talent in resumes.",
    verbose=True,
    llm=llm
)

interviewer_agent = Agent(
    role="Technical Interview Architect",
    goal="Generate algorithmic and system design questions mapping to candidate skills gaps",
    backstory="You are a principal staff engineer conducting technical interviews for distributed backend roles.",
    verbose=True,
    llm=llm
)

def run_recruiter_crew(resume_content: str, job_requirement: str):
    task1 = Task(
        description=f"Parse the following resume: {resume_content}",
        expected_output="A structured markdown report listing matches and gaps.",
        agent=resume_scanner_agent
    )
    
    task2 = Task(
        description=f"Generate 3 custom backend questions based on gaps in: {job_requirement}",
        expected_output="Three technical prompts complete with coding skeleton.",
        agent=interviewer_agent
    )
    
    crew = Crew(
        agents=[resume_scanner_agent, interviewer_agent],
        tasks=[task1, task2],
        process=Process.sequential
    )
    
    return crew.kickoff()
