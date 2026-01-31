import Header from "../Header";
import type { layout } from "./types";

const Layout = (props: layout) => {
    return (
        <>
        <Header />
        {props.children}
        </>
    )
}

export default Layout;