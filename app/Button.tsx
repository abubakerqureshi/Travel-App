import Image from "next/image";

type ButtonProps = {
  type: "button" | "submit";
  title: string;
  icon?: string;
  variant: "btn_white" | "btn_white_text" | "btn_green" | "btn_dark_green" | "btn_dark_green_outline";
  full?: boolean;
};

const variantStyles = {
  btn_white: "bg-white text-green-50 border-white",
  btn_white_text: "text-gray-90 bg-transparent border-none",
  btn_green: "bg-green-50 text-white border-green-50",
  btn_dark_green: "bg-green-90 text-white border-green-90 hover:bg-black",
  btn_dark_green_outline: "bg-green-90 text-white border-gray-20",
};

const Button = ({ type, title, icon, variant, full }: ButtonProps) => {
  return (
    <button
      // Explicit padding values added directly to guarantee button thickness layout-wide
      className={`flex items-center justify-center gap-3 rounded-full border px-8 py-4 font-bold transition-all cursor-pointer whitespace-nowrap ${variantStyles[variant]} ${full ? "w-full" : ""}`}
      type={type}
    >
      {icon && <Image src={icon} alt={title} width={24} height={24} />}
      <label className="text-[16px] font-[700] whitespace-nowrap cursor-pointer inherit-color">
        {title}
      </label>
    </button>
  );
};

export default Button;