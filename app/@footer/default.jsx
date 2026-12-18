import Footer from "./Footer";
import { my_name, project_name } from "../shared/data";

export default function FooterSlot() {
    return <Footer my_name={my_name} project_name={project_name} />;
}
