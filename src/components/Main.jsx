import welcome_img from "../../images/dog_api_welcome_img.jpg";
import BreedSelector from "./BreedSelector";
import ImageGallery from "./ImageGallery";

function Main({
  button_go,
  set_breeds_were_fetched,
  selected_breed,
  set_selected_breed,
  breed_img_count,
  set_breed_img_count,
  image_list,
  set_image_list,
  show_image_gallery,
  set_show_image_gallery,
}) {
  return (
    <main>
      {!button_go
        ? (console.log("Rendering welcome image"),
          (<img src={welcome_img} alt="Dog API Welcome Image" />))
        : (console.log("Rendering BreedSelector component"),
          (
            <>
              <BreedSelector
                button_go={button_go}
                set_breeds_were_fetched={set_breeds_were_fetched}
                selected_breed={selected_breed}
                set_selected_breed={set_selected_breed}
                breed_img_count={breed_img_count}
                set_breed_img_count={set_breed_img_count}
                set_image_list={set_image_list}
                set_show_image_gallery={set_show_image_gallery}
              />
              {show_image_gallery && (
                <ImageGallery
                  selected_breed={selected_breed}
                  image_list={image_list}
                />
              )}
            </>
          ))}
    </main>
  );
}

export default Main;
