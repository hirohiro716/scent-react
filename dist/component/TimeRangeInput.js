import React, { forwardRef, useRef } from "react";
import { StringObject } from "scent-typescript";
/**
 * 時間範囲を入力するコンポーネント。
 *
 * @param range 時数の範囲。
 * @param dispatch 時数の範囲を変更するためのDispatch。
 * @param props
 * @returns
 */
const TimeRangeInput = forwardRef(({ range, dispatch, style, ...props }, ref) => {
    const divInternalStyle = {};
    divInternalStyle.display = "flex";
    divInternalStyle.flexDirection = "row";
    divInternalStyle.alignItems = "center";
    divInternalStyle.gap = "0.3em";
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    let value1 = "";
    let value2 = "";
    if (range) {
        if (range.length > 0) {
            value1 = range[0];
        }
        if (range.length > 1) {
            value2 = range[1];
        }
    }
    const changeEventHandler = () => {
        const value1 = new StringObject(inputRef1.current ? inputRef1.current.value : undefined);
        const value2 = new StringObject(inputRef2.current ? inputRef2.current.value : undefined);
        dispatch([value1.toString(), value2.toString()]);
    };
    return (React.createElement("div", { style: { ...divInternalStyle, ...style }, ref: ref, ...props },
        React.createElement("input", { type: "time", value: value1, onChange: changeEventHandler, ref: inputRef1, style: { width: "6em", textAlign: "center" } }),
        "\u301C",
        React.createElement("input", { type: "time", value: value2, onChange: changeEventHandler, ref: inputRef2, style: { width: "6em", textAlign: "center" } })));
});
TimeRangeInput.displayName = "TimeRangeInput";
export default TimeRangeInput;
