import React, { forwardRef } from "react";
import WaitingCircle from "./WaitingCircle.js";
/**
 * Buttonのコンポーネント。
 *
 * @param wait ボタンを待機中にする場合はtrueを指定する。
 * @param props
 * @returns
 */
const Button = forwardRef(({ wait, disabled, style, children, ...props }, ref) => {
    const styleForButton = { ...style };
    styleForButton.display = "flex";
    styleForButton.justifyContent = "center";
    styleForButton.alignItems = "center";
    return (React.createElement("button", { disabled: wait || disabled, style: styleForButton, ref: ref, ...props },
        children,
        wait && (React.createElement(WaitingCircle, { style: { height: "1em", marginLeft: "0.2em" } }))));
});
Button.displayName = "Button";
export default Button;
