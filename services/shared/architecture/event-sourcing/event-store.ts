export interface DomainEvent {
  id: string;
  aggregateId: string;
  type: string;
  version: number;
  timestamp: string;
  data: any;
}

export class EventStore {
  private store = new Map<string, DomainEvent[]>();

  async saveEvents(aggregateId: string, events: DomainEvent[], expectedVersion: number): Promise<void> {
    const currentEvents = this.store.get(aggregateId) || [];
    const currentVersion = currentEvents.length > 0 ? currentEvents[currentEvents.length - 1].version : 0;
    
    if (currentVersion !== expectedVersion) {
      throw new Error(`ConcurrencyException: Aggregate version mismatch. Expected ${expectedVersion}, got ${currentVersion}`);
    }

    const updatedEvents = [...currentEvents, ...events];
    this.store.set(aggregateId, updatedEvents);
    
    // In production, publish updatedEvents to Kafka stream or event handlers
  }

  async getEventsForAggregate(aggregateId: string): Promise<DomainEvent[]> {
    return this.store.get(aggregateId) || [];
  }
}
