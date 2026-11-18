import React, { ChangeEventHandler, CSSProperties, Dispatch, forwardRef, HTMLAttributes, SetStateAction, useRef } from "react";
import { StringObject } from "scent-typescript";

type TimeRangeInputProps = HTMLAttributes<HTMLDivElement> & {
    range: string[] | undefined,
    dispatch: Dispatch<SetStateAction<string[] | undefined>>,
}

/**
 * 時間範囲を入力するコンポーネント。
 * 
 * @param range 時数の範囲。
 * @param dispatch 時数の範囲を変更するためのDispatch。
 * @param props 
 * @returns 
 */
const TimeRangeInput = forwardRef<HTMLDivElement, TimeRangeInputProps>(({range, dispatch, style, ...props}: TimeRangeInputProps, ref) => {
    const divInternalStyle: CSSProperties = {};
    divInternalStyle.display = "flex";
    divInternalStyle.flexDirection = "row";
    divInternalStyle.alignItems = "center";
    divInternalStyle.gap = "0.3em";
    const inputRef1 = useRef<HTMLInputElement>(null);
    const inputRef2 = useRef<HTMLInputElement>(null);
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
    const changeEventHandler: ChangeEventHandler<HTMLInputElement> = () => {
        const value1 = new StringObject(inputRef1.current ? inputRef1.current.value: undefined);
        const value2 = new StringObject(inputRef2.current ? inputRef2.current.value: undefined);
        dispatch([value1.toString(), value2.toString()]);
    }
    return (
        <div style={{...divInternalStyle, ...style}} ref={ref} {...props}>
            <input type="time" value={value1} onChange={changeEventHandler} ref={inputRef1} style={{width:"6em", textAlign:"center"}} />
            〜
            <input type="time" value={value2} onChange={changeEventHandler} ref={inputRef2} style={{width:"6em", textAlign:"center"}} />
        </div>
    );
});
TimeRangeInput.displayName = "TimeRangeInput";
export default TimeRangeInput;
