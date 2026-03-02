// Import the amqplib library to communicate with RabbitMQ
import amqp from "amqplib";

// This will store the RabbitMQ channel globally
// so it can be reused in other parts of the application
let channel: amqp.Channel;

/**
 * Establishes a connection to RabbitMQ
 * Creates a channel
 * Ensures the payment queue exists
 */
export const connectRabbitMQ = async () => {
  // Connect to RabbitMQ using the URL stored in environment variables
  // Example: amqp://admin:admin123@localhost:5672
  const connection = await amqp.connect(process.env.RABBITMQ_URL!);

  // Create a communication channel from the connection
  // Channels are used to send and receive messages
  channel = await connection.createChannel();

  // Ensure the queue exists (create it if it doesn't)
  // durable: true → queue survives RabbitMQ restarts
  await channel.assertQueue(process.env.PAYMENT_QUEUE!, {
    durable: true,
  });

  console.log("🐇 Connected to RabbitMQ");
};

/**
 * Returns the created RabbitMQ channel
 * Used by other modules to publish or consume messages
 */
export const getChannel = () => channel;