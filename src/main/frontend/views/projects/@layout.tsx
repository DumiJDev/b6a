import {B6aHeader, B6aSidebar} from "@/components"
import {Outlet} from "react-router";

export default function RootLayout() {
    return <div>
        <B6aHeader/>
        <div className="flex flex-1 justify-start">
            <B6aSidebar/>
            <main>
                <Outlet/>
            </main>
        </div>
    </div>
}
