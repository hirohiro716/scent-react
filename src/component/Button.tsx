import React, { ButtonHTMLAttributes, ReactElement, forwardRef } from "react";
import WaitingCircle from "./WaitingCircle.js";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    wait?: boolean,
}

/**
 * Buttonのコンポーネント。
 * 
 * @param wait ボタンを待機中にする場合はtrueを指定する。
 * @param props 
 * @returns 
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(({wait, disabled, style, children, ...props}, ref): ReactElement => {
    const styleForButton = {...style};
    styleForButton.display = "flex";
    styleForButton.justifyContent = "center";
    styleForButton.alignItems = "center";
    return (
        <button disabled={wait || disabled} style={styleForButton} ref={ref} {...props}>
            {children}
            {wait && (
                <WaitingCircle style={{height:"1em", marginLeft:"0.2em"}} />
            )}
        </button>
    );
});
Button.displayName = "Button";
export default Button;
