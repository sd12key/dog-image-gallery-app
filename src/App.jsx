import { useState, useEffect } from "react";

import Header from "./components/Header";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Main from "./components/Main";

function App() {
  const [button_go, set_button_go] = useState(false);
  const [breeds_were_fetched, set_breeds_were_fetched] = useState(false);
  const [selected_breed, set_selected_breed] = useState("");
  const [breed_img_count, set_breed_img_count] = useState(1);
  const [image_list, set_image_list] = useState([]);
  const [show_image_gallery, set_show_image_gallery] = useState(false);

  function go_button_clicked() {
    set_button_go(true);
    set_selected_breed("");
    set_breed_img_count(1);
    set_breeds_were_fetched(false);
    set_image_list([]);
    set_show_image_gallery(false);
  }

  function off_button_clicked() {
    set_button_go(false);
  }

  useEffect(() => {
    console.log("breeds_were_fetched STATE CHANGE: ", breeds_were_fetched);
  }, [breeds_were_fetched]);

  return (
    <>
      <Header />
      <Nav
        button_go={button_go}
        handle_go_click={go_button_clicked}
        handle_off_click={off_button_clicked}
      >
        <span className="nav_short">API</span>
        <span className="nav_long">Dog Image API</span>
      </Nav>
      <Main
        button_go={button_go}
        set_breeds_were_fetched={set_breeds_were_fetched}
        selected_breed={selected_breed}
        set_selected_breed={set_selected_breed}
        breed_img_count={breed_img_count}
        set_breed_img_count={set_breed_img_count}
        image_list={image_list}
        set_image_list={set_image_list}
        show_image_gallery={show_image_gallery}
        set_show_image_gallery={set_show_image_gallery}
      />
      <Footer>React App</Footer>
    </>
  );
}

export default App;
