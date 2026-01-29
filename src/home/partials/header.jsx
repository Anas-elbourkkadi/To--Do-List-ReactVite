import { MdLightMode } from "react-icons/md";
import { IoMdCheckmark } from "react-icons/io";
import { useState } from "react";

let Header = () => {
    const [vlaueInput, setValue] = useState('');
    const [valueList, setList] = useState([]);
    const deletTask = (index) => {
        setList(valueList.filter((_, i) => i !== index));
    }
    const toggle = (index) => {
        setList(prev =>
            prev.map((item, i) =>
                i === index ? { ...item, state: !item.state } : item
            )
        );
    }

    const craetTask = () => {
        return (
            valueList.map((e, i) => (
                <div key={i} className="py-4 px-5 flex  justify-between space-x-3  items-center border-b-2 border-gray-700">
                    <div className="flex items-center gap-x-3">

                        <div onClick={() => toggle(i)} className="border-2 border-gray-500 rounded-full w-6 h-6 box-border flex items-center justify-center">
                            {
                                e.state && <IoMdCheckmark />
                            }
                        </div>
                        <p className={`${e.state && "text-gray-700 line-through"}`}>{e.task}</p>
                    </div>
                    <div className=" text-gray-600">
                        <button onClick={() => deletTask(i)} className="border-2 border-transparent  px-3 py-1 rounded-full hover:border-gray-500 cursor-pointer">delet</button>
                    </div>
                </div>

            ))
        )

    }
    const toDo = () => {
        if (vlaueInput) {
            setList([...valueList, { task: vlaueInput, state: false }]);
            setValue('');
            console.log(valueList)

        }

    }
    return (
        <header className="bg-[url(/images/bg-desktop-dark.jpg)] h-70 w-screen space-y-9 ">
            <div className="flex justify-center items-end gap-x-96 text-white h-[50%] text-3xl left-[30%] uppercase  ">
                <h1>todo</h1>
                <MdLightMode className="cursor-pointer" />
            </div>
            <div className="flex justify-center text-gray-500 relative ">
                <input onChange={(e) => setValue(e.target.value)} value={vlaueInput} type="text" className="bg-[#25273c] outline-0 border-0 w-[38%] py-3 ps-10 shadow-black shadow-2xl" placeholder="create a new todo list" />
                <button onClick={toDo} className="absolute right-4/12 top-3 cursor-pointer">added</button>
            </div>
            <div className="flex justify-center text-white " >
                <div className=" bg-[#25273c] w-[38%] h-75 shadow-black shadow-2xl overflow-y-scroll">

                    <div className="py-4 px-5 flex  justify-between space-x-3  items-center border-b-2 border-gray-700">
                        <div className="flex items-center gap-x-3">

                            <div className="border-2 border-gray-500 rounded-full w-6 h-6 box-border flex items-center justify-center">
                                {/* <IoMdCheckmark /> */}
                            </div>
                            <p>the first task</p>
                        </div>
                        <div className=" text-gray-600">
                            <button className="border-2 border-transparent  px-3 py-1 rounded-full hover:border-gray-500 cursor-pointer">delet</button>
                        </div>
                    </div>

                    {
                        craetTask()
                    }

                </div>
            </div>
        </header>
    )
}

export default Header;