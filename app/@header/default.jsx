import Header from "./Header";
import { my_name, project_name } from "../shared/data";

export default function HeaderSlot() {
    return <Header my_name={my_name} project_name={project_name} />;
}
