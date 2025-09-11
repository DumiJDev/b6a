import { useState } from "react";
import { Button } from "./ui/button";
import {DropdownMenu, DropdownMenuContent, DropdownMenuLabel,
    DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger} from "@/components/ui/dropdown-menu";
import { Avatar } from "./ui/avatar";

export function B6aHeader() {
    const [position, setPosition] = useState<string>()
    return <header className='flex flex-1 items-center justify-between'>
        <div className="flex flex-1 items-center justify-end gap-1.5">
            <img alt={'logo'}/>
            <span>/</span>
            <button>oi</button>
        </div>
        <div className="flex flex-1 items-center justify-end gap-1.5">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Open</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56">
                  <DropdownMenuLabel>Panel Position</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
                    <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            <Avatar>Profile</Avatar>
        </div>
    </header>
}