import React, { useMemo } from "react";
import { CSSProperties, Dispatch, forwardRef, HTMLAttributes, ReactElement, SetStateAction } from "react";
import { Datetime, StringObject } from "scent-typescript";

type NearbyMonthTouchInputProps = HTMLAttributes<HTMLDivElement> & {
    date: Datetime | undefined,
    dispatch: Dispatch<SetStateAction<Datetime | undefined>>,
    inputStyle?: CSSProperties,
    buttonStyle?: CSSProperties,
}

/**
 * 初期値の付近の年月をタッチ入力するコンポーネント。
 * 
 * @param date 対象の日付。
 * @param dispatch ユーザーがボタンを押した際に年月を変更するためのDispatch。
 * @param inputStyle input要素へ渡すスタイル。
 * @param buttonStyle button要素へ渡すスタイル。
 * @param props 
 * @returns 
 */
const NearbyMonthTouchInput = forwardRef<HTMLDivElement, NearbyMonthTouchInputProps>(({date, dispatch, style, inputStyle, buttonStyle, ...props}, ref): ReactElement => {
    const internalStyle: CSSProperties = {};
    internalStyle.display = "inline-block";
    const rowStyle: CSSProperties = {};
    rowStyle.display = "flex";
    rowStyle.flexDirection = "row";
    rowStyle.alignItems = "stretch";
    rowStyle.gap = "0.3em";
    const inputInternalStyle: CSSProperties = {};
    inputInternalStyle.width = "6em";
    inputInternalStyle.textAlign = "center";
    const buttonInternalStyle: CSSProperties = {};
    buttonInternalStyle.width = "2em";
    const currentMonth = useMemo<Datetime>(() => date ? date : new Datetime(), [date]);
    const goForwardMonth = () => {
        const futureMonth = currentMonth.clone();
        futureMonth.addMonth(1);
        dispatch(futureMonth);
    }
    const goBackMonth = () => {
        const pastMonth = currentMonth.clone();
        pastMonth.addMonth(-1);
        dispatch(pastMonth);
    }
    return (
        <div style={{...internalStyle, ...style}} ref={ref} {...props}>
            <div style={rowStyle}>
                <input type="text" value={StringObject.join([currentMonth.getYear(), "/", currentMonth.getMonth()]).toString()} readOnly={true} style={{...inputInternalStyle, ...inputStyle}} />
                <button type="button" onClick={goForwardMonth} style={{...buttonInternalStyle, ...buttonStyle}}>↑</button>
                <button type="button" onClick={goBackMonth} style={{...buttonInternalStyle, ...buttonStyle}}>↓</button>
            </div>
        </div>
    );
});
NearbyMonthTouchInput.displayName = "NearbyMonthTouchInput";
export default NearbyMonthTouchInput;
