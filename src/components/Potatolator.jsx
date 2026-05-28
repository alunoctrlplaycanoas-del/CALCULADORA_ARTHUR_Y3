import { useState } from "react";

export function Potatolator() {

    // Combinações da Batatadora
    const handlePotatolate = (conta) => {

        const receitas = {
            "🥔+🍽": "🤮",
            "🍠+🍽": "😵",
            "🍟+🍽": "😋",
            "🥔+🥚+🔥": "🥘",
            "🥔+🔪+🔥": "🍟",
            "🍠+🔥+🍽": "😭",   
            "🥔+🔪+🍽": "😐",
            "🥔": "🥔",
            "🍠": "🍠",
            "🍽":"🍽",
            "🍟": "🍟",
            "🔥": "🔥",
            "🍠": "🍠",
            "🥚": "🥚",
            "🔪": "🔪",
            "🍽+🍽": "🤮",
            "🥔-🥔": "😢",
            "🍠-🍠": "🥳",
            "🥔+🥔": "🥔🥔",
            "🍠+🍠": "🍠🍠",
            "🔥+🍽": "😵",
            "🔥+🥚": "🍳",
            "🍟+🔥":"😢",
            "🔪+🍽": "😵",
            "🍠+🔪": "🤮",
            "🍠+🥔": "😔",
            "🥔+🍠": "😔",
            "🥔+🔥": "😋",
            "🍠+🔥": "😠",
            "🔥+🔥": "💥",
            "🥚+🍽": "🤮",
            "🥚+🔥+🍽": "😋",
            "🥔+🍽+🍟+🔥+🍠+🥚+🔪": "😵‍💫"
//🥔
//🍠
//🔪
//🥚
//🍟
//🍽
//🔥
        };

        return receitas[conta] || "";
    };

    // Estados
    const [input, setInput] = useState("");
    const [result, setResult] = useState("");

    // Classes
    const buttonClassName =
        "flex justify-center items-center text-4xl font-bold rounded-2xl";

    const hoverClassName =
        "hover:opacity-75 transition ease-in-out duration-300 hover:scale-105";

    // Adiciona valor no input
    const handleClick = (value) => {
        setInput((prev) => prev + value);
    };

    // Calcula
    const valorCalculos = () => {
        setResult(handlePotatolate(input));
    };

    // Limpa tudo
    const handleClear = () => {
        setInput("");
        setResult("");
    };

    // Remove último caractere
    const handleDelete = () => {
        setInput((prev) => prev.slice(0, -1));
    };

    return (
        <div className="w-full min-h-screen flex justify-center items-center bg-[#f8f5ef] p-10">

            <div className="grid shadow-2xl w-[620px] rounded-[40px] overflow-hidden">

                {/* Título */}
                <div className="bg-[#D4A373] text-white p-8 text-center text-5xl font-black tracking-wide">
                    🥔 Batatadora
                </div>

                {/* Display */}
                <div className="bg-[#CCD5AE] text-white min-h-[260px] flex flex-col justify-end items-end p-12 gap-8">

                    <span className="text-4xl break-all">
                        {input || "0"}
                    </span>

                    <div className="flex justify-between w-full items-center text-7xl font-black">
                        <span>=</span>

                        <span>
                            {result || "?"}
                        </span>
                    </div>
                </div>

                {/* Botões */}
                <div className="bg-[#FEFAE0] p-8 grid grid-cols-4 gap-6">

                    {/* AC */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-[#FAEDCD] h-[110px]`}
                        onClick={handleClear}
                    >
                        AC
                    </button>

                    {/* DEL */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-[#FAEDCD] h-[110px]`}
                        onClick={handleDelete}
                    >
                        DEL
                    </button>

                    {/* + */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-[#E9EDC9] text-[#D4A373] h-[110px]`}
                        onClick={() => handleClick("+")}
                    >
                        +
                    </button>

                    {/* - */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-[#E9EDC9] text-[#D4A373] h-[110px]`}
                        onClick={() => handleClick("-")}
                    >
                        -
                    </button>

                    {/* 🥔 */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-white h-[110px]`}
                        onClick={() => handleClick("🥔")}
                    >
                        🥔
                    </button>

                    {/* 🍽 */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-white h-[110px]`}
                        onClick={() => handleClick("🍽")}
                    >
                        🍽
                    </button>

                    {/* 🍟 */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-white h-[110px]`}
                        onClick={() => handleClick("🍟")}
                    >
                        🍟
                    </button>

                    {/* 🔥 */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-white h-[110px]`}
                        onClick={() => handleClick("🔥")}
                    >
                        🔥
                    </button>

                    {/* 🍠 */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-white h-[110px]`}
                        onClick={() => handleClick("🍠")}
                    >
                        🍠
                    </button>

                    {/* 🥚 */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-white h-[110px]`}
                        onClick={() => handleClick("🥚")}
                    >
                        🥚
                    </button>

                    {/* 🔪 */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} bg-white h-[110px]`}
                        onClick={() => handleClick("🔪")}
                    >
                        🔪
                    </button>

                    {/* = */}
                    <button
                        className={`${buttonClassName} ${hoverClassName} col-span-3 bg-[#D4A373] text-white h-[110px] text-5xl`}
                        onClick={valorCalculos}
                    >
                        =
                    </button>

                </div>
            </div>
        </div>
    );
}