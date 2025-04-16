import { useQuery } from "@tanstack/react-query";
import { Carousel } from "./carousel";
import { getData } from "./service";

export const Carouselobj = () => {
  const { data } = useQuery({
    queryKey: ["products"],
    queryFn: getData,
  });

  interface rating {
    rate: number;
    count: number;
  }

  interface item {
    id: number;
    price: number;
    rating: rating;
    title: string;
    image: string;
    category: string;
    description: string;
    quantity: number; // 👈 added quantity
  }

  return (
    <section className="w-full overflow-x-auto bg-accent text-foreground">
      <ul className="flex animate-carousel items-center justify-center gap-5 py-6">
        {data?.map((item: item) => (
          <Carousel obj={{ ...item, quantity: 1 }} key={item.id} />
        ))}
      </ul>
    </section>
  );
};
