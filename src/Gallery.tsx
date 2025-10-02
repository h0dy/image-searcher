import { useSuspenseQuery } from "@tanstack/react-query";
import { getImages } from "./api/unsplash";
import Loading from "./Loading";
import GalleryImage from "./GalleryImage";
import useGlobalContext from "./globalContext";

const Gallery = () => {
  const { searchTerm } = useGlobalContext();

  const { isPending, isError, data } = useSuspenseQuery({
    queryKey: ["images", searchTerm],
    queryFn: () => getImages(searchTerm),
  });

  return (
    <section className="pb-10">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-5 place-items-center max-md:grid-cols-1">
        {isPending ? (
          <Loading />
        ) : isError ? (
          <h2>There was ana error</h2>
        ) : (
          <>
            {data.results.length < 1 ? (
              <h2>There was no results</h2>
            ) : (
              data.results.map((img) => {
                return <GalleryImage {...img} key={img.id} />;
              })
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Gallery;
