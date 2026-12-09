"use client";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { API_URL } from "@/utils/api";

async function getTickets() {
  const res = await fetch(`${API_URL}/tickets`, { cache: "no-store" });
  if (!res.ok) throw new Error("Could not load tickets");
  return res.json();
}

const TicketList = () => {
  const { data, isLoading, isError } = useQuery({
    queryFn: getTickets,
    queryKey: ["tickets"],
  });

  const tickets = data;
  if (isLoading) return "Loading...";
  if (isError)
    return (
      <div className="error">
        Couldn&apos;t load the tickets. Is the tickets API running? (npm run
        server)
      </div>
    );
  return (
    <>
      {tickets.map((ticket) => (
        <div key={ticket.id} className="card my-5">
          <Link href={`/tickets/${ticket.id}`}>
            <h3>{ticket.title}</h3>
            <p>
              {ticket.body.length > 200
                ? `${ticket.body.slice(0, 200)}...`
                : ticket.body}
            </p>
            <div className={`pill ${ticket.priority}`}>
              {ticket.priority} priority
            </div>
          </Link>
        </div>
      ))}

      {tickets.length === 0 && (
        <p className="text-center">There are no open tickets</p>
      )}
    </>
  );
};

export default TicketList;
