import { useState } from "react"
import { ChevronDown, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/UI/select.jsx";

import { cn } from "../../lib/cn";

const Collapse = ({
  title, 
  description, 
  className, 
  selectOptions=[], 
  setOption, 
  onToggle,
  children, 
  ...props
}) => {

  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    const next = !isOpen;
    setIsOpen(next);

    if (onToggle != null || onToggle != undefined) {
      onToggle(next);
    }
  }

  return(
    <div 
      className={cn("w-full bg-white border border-border rounded-lg p-6 flex flex-col gap-3", className)} 
      {...props}
    >
      <section className={`w-full flex flex-row gap-5 items-center ${isOpen ? "pb-3 border-b-[1.5px] border-border" : ""}`}>
        <section className="w-full flex flex-col">
          <h3 className="font-semibold text-xl text-primary">{title}</h3>
          <p className="text-sm text-text-secondary col-start-1 row-start-2">{description? description : ""}</p>
        </section>
        { selectOptions.length != 0 &&
          <Select items={selectOptions} onValueChange={(value) => setOption(value)} defaultValue={selectOptions[0]}>
            <SelectTrigger className={"w-1/4"}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white items-center">
              {selectOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
        <button
          type="button"
          className="ml-auto col-start-3"
          onClick={handleToggle}
        >
          <ChevronDown
            size={20}
            className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </section>
      { isOpen && children }
    </div>
  );
}

export default Collapse;