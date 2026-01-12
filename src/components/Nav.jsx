import Button from "./Button";

import dog_api_logo_svg from "../../icons/dog_api_logo_white.svg";

function Nav({ children, button_go, handle_go_click, handle_off_click }) {
  return (
    <nav>
      <Button
        on_click={handle_off_click}
        class_name={`${button_go ? "show_fav_button" : "hide_fav_button"}`}
        disabled={!button_go}
      >
        <span className="button_short">Off</span>
        <span className="button_long">Close</span>
      </Button>

      <div className="nav_wrapper">
        <div className="nav_logo">
          <img src={dog_api_logo_svg} alt="Dog API logo" />
        </div>
        <h1>{children}</h1>
      </div>

      <Button
        on_click={handle_go_click}
        class_name={`${button_go ? "hide_go_button" : "show_go_button"}`}
        disabled={button_go}
      >
        <span className="button_short">On</span>
        <span className="button_long">Use API</span>
      </Button>
    </nav>
  );
}

export default Nav;
