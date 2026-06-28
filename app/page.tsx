import { events } from "@/lib/constants";
import EventCard from "./components/EventCard";
import ExploreBtn from "./components/ExploreBtn";


export default function Home() {
  return (
    <section >
      <h1 className="text-center">
        The Hub for every Dev <br/> Event you cant miss
      </h1>
      <p className="text-center mt-5">
        Hachatons, meetups, workshops, and more. Find the best events for developers in your area and online. Stay updated with the latest happenings in the tech world and never miss an opportunity to learn and grow your skills.
      </p>
      <ExploreBtn />

      <div className="mt-10 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events">
            {events.map((event)=>(

              <li key={event.title}>
                 <EventCard {...event}/>
              </li>

                
            ))}
        </ul>
      </div>
    </section>
  );
}
