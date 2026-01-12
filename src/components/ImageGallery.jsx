import { useState, useEffect } from "react";
import { to_title_case } from "../lib/string_functions.js";

function ImageGallery({ selected_breed, image_list }) {
  const [expanded_image, set_expanded_image] = useState(null);
  const [fetched_breed, set_fetched_breed] = useState(selected_breed);

  const breed_img_count = image_list.length;

  useEffect(() => {
    if (image_list.length > 0) {
      set_fetched_breed(selected_breed);
    }
  }, [image_list]);

  useEffect(() => {
    // I don't know how to do this in React (disable scroll on body), had to do directly via DOM manipulation
    if (expanded_image !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [expanded_image]);

  const handle_image_click = (url) => {
    set_expanded_image(url);
  };

  const close_expanded_view = () => {
    set_expanded_image(null);
  };

  return (
    <>
      <div className="image_gallery_header">
        <h3>
          {to_title_case(fetched_breed)}&nbsp;({breed_img_count}
          <span className="gallery_heading_extended">
            {breed_img_count === 1 ||
            (breed_img_count > 20 && breed_img_count % 10 === 1)
              ? " image fetched"
              : " images fetched"}
          </span>
          )
        </h3>
      </div>
      <div className="image_gallery_wrapper">
        {image_list.map((url, index) => {
          return (
            <div key={index} className="gallery_image_wrapper">
              <img
                src={url}
                alt={`Breed ${fetched_breed}`}
                className="gallery_image"
                loading="lazy"
                onClick={() => handle_image_click(url)}
              />
            </div>
          );
        })}
      </div>

      {/* full-resolution expanded image expanded on click */}
      {expanded_image && (
        <div className="expanded_image_overlay">
          <div className="expanded_image_content">
            <img
              src={expanded_image}
              alt="Expanded Breed"
              className="expanded_image"
              onClick={close_expanded_view}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default ImageGallery;
