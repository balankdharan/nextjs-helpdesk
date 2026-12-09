import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h2>Dashboard</h2>
      <p>
        Welcome to the helpdesk. Raise a ticket when something on the website
        or in our tools isn&apos;t working, and give it a priority so the team
        knows what to look at first. Open any ticket to read the full details.
      </p>

      <div className="flex justify-center my-8">
        <Link href="/tickets">
          <button className="btn-primary">View Tickets</button>
        </Link>
      </div>

      <h2>Company Updates</h2>

      <div className="card">
        <h3>New member of the web dev team</h3>
        <p>
          Please welcome Asha, who joins us as a frontend developer this week.
          She&apos;ll be picking up UI tickets first, so expect faster fixes on
          layout and styling issues.
        </p>
      </div>
      <div className="card">
        <h3>New website live!</h3>
        <p>
          The redesigned company website went live on Monday. If you spot a
          broken link, a missing image or anything that looks off, raise a
          ticket with the page address and a short description.
        </p>
      </div>
    </main>
  );
}
