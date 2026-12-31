import { alsoMe } from "@/content/record";
import { Desk } from "./desk";
import { Rally } from "./rally";
import { Ride } from "./ride";

/** Who Lalith is away from work: the road, the desk and the court. */
export function Beyond() {
  return (
    <div id="beyond">
      <Ride />
      <Desk />
      <Rally />
      <section aria-label="Also me" className="paper px-gutter py-16">
        <dl className="mx-auto grid max-w-[78rem] gap-x-12 gap-y-8 wide:grid-cols-3">
          {alsoMe.map((item) => (
            <div key={item.title} className="border-t border-ink pt-4">
              <dt className="display text-[1.25rem]">{item.title}</dt>
              <dd className="mt-1.5 max-w-[28rem] leading-relaxed">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
