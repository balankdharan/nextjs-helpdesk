import { notFound } from "next/navigation";
import { SERVER_API_URL } from "@/utils/api";

// Tickets are created all the time, so each one is loaded when it's opened
// rather than built ahead of time.
export const dynamic = "force-dynamic";

async function getTicket(id) {
  const res = await fetch(`${SERVER_API_URL}/tickets/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    notFound();
  }
  return res.json();
}

const TicketDetails = async ({ params }) => {
  const ticket = await getTicket(params.id);
  return (
    <main>
      <nav>
        <h2>Ticket Details</h2>
      </nav>
      <div className="card">
        <h3>{ticket.title}</h3>
        <small className="text-gray-500">Created by {ticket.user_email}</small>
        <p>{ticket.body}</p>
        <div className={`pill ${ticket.priority}`}>
          {ticket.priority} priority
        </div>
      </div>
    </main>
  );
};

export default TicketDetails;
