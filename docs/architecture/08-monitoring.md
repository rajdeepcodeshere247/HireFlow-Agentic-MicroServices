# Monitoring Architecture Diagram

This diagram displays the flow of metrics, log collection, alerts, and dashboard visualizations.

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart LR
    classDef target fill:#eff6ff,stroke:#2563eb,stroke-width:1px;
    classDef collector fill:#faf5ff,stroke:#7c3aed,stroke-width:1px;

    subgraph Targets ["Monitored Resources"]
        UserSvc[User Service pod :4002]:::target
        IntSvc[Interview Service pod :4003]:::target
        CodeExec[Sandbox Pod :4004]:::target
        Postgres[PostgreSQL DB Node]:::target
    end

    subgraph Scraping ["Telemetry Scraper"]
        Prom[Prometheus Server Engine]:::collector
    end
    
    subgraph Visualization ["Dashboard & Alert Manager"]
        Grafana[Grafana Engine]
        Alerts[Alertmanager Manager]
    end

    UserSvc -->|Scrape /metrics| Prom
    IntSvc -->|Scrape /metrics| Prom
    CodeExec -->|Scrape /metrics| Prom
    
    Prom -->|Metric Queries| Grafana
    Prom -->|Trigger metrics criteria| Alerts
    
    Grafana -->|Render Dashboard panels| UI[Staff Grafana View]
    Alerts -->|Send notifications| Slack[Recruit Slack Alert Channel]
```
