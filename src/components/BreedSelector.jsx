import { useState, useEffect } from "react";
import Button from "./Button";
import { to_title_case } from "../lib/string_functions.js";

const DOG_API_URL = "https://dog.ceo/api/breeds/list/all";
const DOG_API_IMG_URL = "https://dog.ceo/api/breed";

function BreedSelector({
  button_go,
  set_breeds_were_fetched,
  selected_breed,
  set_selected_breed,
  breed_img_count,
  set_breed_img_count,
  set_image_list,
  set_show_image_gallery,
}) {
  const [show_breed_list, set_show_breed_list] = useState(false);
  const [breed_array, set_breed_array] = useState([]);
  const [button_fetch_img, set_button_fetch_img] = useState(false);
  const [button_fetch_images_is_enabled, set_button_fetch_images_is_enabled] =
    useState(false);

  async function fetch_breeds() {
    try {
      const response = await fetch(DOG_API_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch breed list");
      }
      const data = await response.json();
      const array = Object.keys(data.message).map((breed) => ({
        breed,
        sub_breeds: data.message[breed],
      }));
      set_breed_array(array);
      set_breeds_were_fetched(true);
    } catch (error) {
      console.error("Error fetching breed list:", error);
    }
  }

  useEffect(() => {
    console.log("useEffect for BUTTON_GO is called");
    if (button_go) {
      console.log("actual fetching start (breeeds)");
      fetch_breeds();
      console.log("actual fetching end (breeeds)");
    }
  }, [button_go]);

  async function fetch_image_urls() {
    if (!selected_breed) return;

    let breed_path = selected_breed.includes(" : ")
      ? selected_breed.split(" : ").join("/")
      : selected_breed;

    const image_url = `${DOG_API_IMG_URL}/${breed_path}/images`;
    try {
      const response = await fetch(image_url);
      if (!response.ok) {
        throw new Error("Failed to fetch breed images");
      }
      const data = await response.json();
      if (breed_img_count === "All") {
        set_image_list(data.message);
      } else {
        set_image_list(data.message.slice(0, breed_img_count));
      }
      console.log("Fetched image URLs:", data.message);
      set_button_fetch_img(false);
      set_show_image_gallery(true);
    } catch (error) {
      console.error("Error fetching breed images:", error);
    }
  }

  useEffect(() => {
    console.log("useEffect for FETCH_IMAGES is called");
    if (button_fetch_img) {
      console.log("actual fetching start (image urls)");
      fetch_image_urls();
      console.log("actual fetching end (image urls)");
      set_button_fetch_images_is_enabled(false);
    }
  }, [button_fetch_img]);

  function handle_select_breed_button() {
    if (show_breed_list) {
      set_show_breed_list(false);
    } else {
      set_show_breed_list(true);
    }
  }

  function handle_breed_click(event) {
    const target = event.target;
    if (target.classList.contains("breed_button")) {
      const breed = target.getAttribute("data-breed");
      set_selected_breed(breed);
      set_show_breed_list(false);
    }
  }

  function handle_breed_img_count_change(increment) {
    set_breed_img_count((previous_count) => {
      if (previous_count === 100 && increment > 0) {
        return "All";
      } else if (previous_count === "All") {
        if (increment < 0) {
          return 100;
        }
        return "All";
      } else {
        return Math.max(1, Math.min(100, previous_count + increment));
      }
    });
  }

  useEffect(() => {
    console.log("useEffect for BREED_IMG_COUNT is called");
    if (selected_breed) set_button_fetch_images_is_enabled(true);
  }, [selected_breed, breed_img_count]);

  function flatten_breed_array(breed_array) {
    const flattened_array = [];

    breed_array.forEach(({ breed, sub_breeds }) => {
      flattened_array.push({
        breed,
        is_main: true,
      });

      if (sub_breeds.length > 0) {
        sub_breeds.forEach((sub_breed) => {
          flattened_array.push({
            breed: `${breed} : ${sub_breed}`,
            is_main: false,
          });
        });
      }
    });

    return flattened_array;
  }

  function BreedList() {
    const flattened_breed_array = flatten_breed_array(breed_array);

    return (
      <div className="breed_list" onClick={handle_breed_click}>
        {flattened_breed_array.map(({ breed, is_main }) => (
          <Button
            key={breed}
            data-breed={breed}
            class_name={`breed_button ${is_main ? "breed_main" : "breed_sub"}`}
          >
            {is_main ? to_title_case(breed) : `> ${to_title_case(breed)}`}
          </Button>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="breed_selector">
        <div className="breed_name">
          <Button
            on_click={handle_select_breed_button}
            class_name="breed_button_main"
          >
            {selected_breed ? to_title_case(selected_breed) : "Select Breed"}
          </Button>
        </div>
        <div className="breed_img_count">
          <div className="breed_img_count_buttons">
            <Button
              class_name={"b_minus"}
              on_click={() => handle_breed_img_count_change(-10)}
            >
              -10
            </Button>
            <Button
              class_name={"b_minus"}
              on_click={() => handle_breed_img_count_change(-1)}
            >
              -1
            </Button>
            <h2>{breed_img_count}</h2>
            <Button
              class_name={"b_plus"}
              on_click={() => handle_breed_img_count_change(1)}
            >
              +1
            </Button>
            <Button
              class_name={"b_plus"}
              on_click={() => handle_breed_img_count_change(10)}
            >
              +10
            </Button>
          </div>
        </div>

        <div className="fetch_breed_list">
          <Button
            on_click={() => set_button_fetch_img(true)}
            disabled={!button_fetch_images_is_enabled}
          >
            Get Images
          </Button>
        </div>
      </div>
      {show_breed_list && breed_array.length > 0 && <BreedList />}
    </>
  );
}

export default BreedSelector;
