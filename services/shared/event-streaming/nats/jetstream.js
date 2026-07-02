const { connect, JSONCodec } = require('nats');

let natsConn = null;

async function connectNats() {
  if (!natsConn) {
    const servers = process.env.NATS_URL || 'nats://localhost:4222';
    let retries = 10;
    while (retries > 0) {
      try {
        natsConn = await connect({ servers });
        console.log(`[NATS Client] Connected to ${servers}`);
        break;
      } catch (err) {
        console.warn(`[NATS Client] Connection attempt failed (${retries} retries left): ${err.message}`);
        retries--;
        if (retries === 0) throw err;
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }
  }
  return natsConn;
}

async function publishToJetStream(subject, data) {
  try {
    const nc = await connectNats();
    const jsm = await nc.jetstreamManager();
    
    // Ensure stream exists
    await jsm.streams.add({ name: 'HIREFLOW_STREAM', subjects: ['hireflow.*'] }).catch(() => {});
    
    const js = nc.jetstream();
    const jc = JSONCodec();
    await js.publish(subject, jc.encode(data));
    console.log(`[NATS Publisher] Event published to subject "${subject}"`);
  } catch (err) {
    console.error(`[NATS Publisher] Failed to publish event to subject "${subject}":`, err.message);
  }
}

async function subscribeToSubject(subject, callback) {
  try {
    const nc = await connectNats();
    const sub = nc.subscribe(subject);
    const jc = JSONCodec();
    
    (async () => {
      for await (const msg of sub) {
        try {
          const data = jc.decode(msg.data);
          await callback(data, msg.subject);
        } catch (err) {
          console.error(`[NATS Subscriber] Error processing message on "${msg.subject}":`, err.message);
        }
      }
    })();
    
    console.log(`[NATS Subscriber] Subscribed to subject: ${subject}`);
    return sub;
  } catch (err) {
    console.error(`[NATS Subscriber] Failed to subscribe to subject "${subject}":`, err.message);
    // Retry connection/subscription after 5 seconds
    setTimeout(() => subscribeToSubject(subject, callback), 5000);
  }
}

module.exports = {
  connectNats,
  publishToJetStream,
  subscribeToSubject,
};
