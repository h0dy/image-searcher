import { GoLinkExternal } from "react-icons/go";
import type { Image } from "./types/unsplashImages";

const GalleryImage = ({
  id,
  urls,
  alt_description,
  description,
  user,
  likes,
  links,
}: Image) => {
  const url = urls?.regular;
  return (
    <div
      key={id}
      className="size-72 relative max-lg:h-40 max-lg:w-[22rem] group"
    >
      <img className="size-full object-cover" src={url} alt={alt_description} />

      {/* image statics container */}
      <div className="absolute bottom-0 left-0 right-0 py-2 px-4 text-white duration-500 bg-black opacity-0 group-hover:opacity-100 ">
        <div className="flex justify-between w-full">
          <div className="font-normal">
            <p className="text-sm">
              {description?.substring(0, 60)}
              {description && description?.length > 60 && "..."}
            </p>
            <p className="text-xs">
              By: {user.first_name} - {likes} Likes
            </p>
          </div>
          <div className="flex-center cursor-pointer hover:scale-110 duration-150">
            <a href={links.html} target="_blank">
              <GoLinkExternal />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryImage;
