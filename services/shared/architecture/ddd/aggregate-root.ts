import { DomainEvent } from "../event-sourcing/event-store";

export abstract class AggregateRoot {
  protected id: string = "";
  protected version: number = 0;
  private uncommittedEvents: DomainEvent[] = [];

  getId(): string {
    return this.id;
  }

  getVersion(): number {
    return this.version;
  }

  getUncommittedEvents(): DomainEvent[] {
    return this.uncommittedEvents;
  }

  clearEvents() {
    this.uncommittedEvents = [];
  }

  protected apply(event: DomainEvent, isNew: boolean = true) {
    const handlerName = `on${event.type}`;
    const handler = (this as any)[handlerName];
    
    if (typeof handler === "function") {
      handler.bind(this)(event);
    } else {
      throw new Error(`DomainEvent handler '${handlerName}' not implemented on ${this.constructor.name}`);
    }

    if (isNew) {
      this.uncommittedEvents.push(event);
      this.version += 1;
    }
  }

  loadFromHistory(history: DomainEvent[]) {
    for (const event of history) {
      this.apply(event, false);
      this.version = event.version;
    }
  }
}
