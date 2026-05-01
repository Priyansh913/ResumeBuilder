import Theme1 from "./Theme1/Theme1";
import Theme2 from "./Theme2/Theme2"
import Theme3 from "./Theme3/Theme3"

export default function ResumeRenderer({ theme, data }) {

  switch (theme) {
    case "theme3":
        return <Theme3 data={data}/>

    case "theme2":
      return <Theme2 data={data} />;

    case "theme1":
    default:
      return <Theme1 data={data} />;
  }
}