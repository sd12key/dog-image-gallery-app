import sequence_scroll_img from "../../images/dog_sequence_scroll.jpg";

const ALT_TEXT = "Dog Breeds Scrolling Image";

function Header() {
  return (
    <header>
      <div className="sequence_scroll_div">
        <div className="inner_scroll_div">
          {Array.from({ length: 3 }).map((element, index) => (
            <img
              key={index}
              src={sequence_scroll_img}
              alt={ALT_TEXT}
              className="scrolling_image"
            />
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
