import { CSSProperties, Dispatch, HTMLAttributes, MouseEvent, ReactElement, SetStateAction, forwardRef } from "react";
import React from "react";

type PopupProps = HTMLAttributes<HTMLDivElement> & {
    showing: boolean | undefined,
    dispatch: Dispatch<SetStateAction<boolean>>,
    width: string,
    isDefaultCloseOperationEnabled?: boolean,
    closeButtonStyle?: CSSProperties,
    overlayBackgroundStyle?: CSSProperties,
    cancelFunction?: () => Promise<void>,
}

/**
 * ポップアップを表示するバナーのコンポーネント。
 * 
 * @param showing 表示する場合はtrueを指定する。
 * @param dispatch 表示と非表示を切り替えるためのDispatch。
 * @param width ダイアログの幅。
 * @param isDefaultCloseOperationEnabled デフォルトの閉じる操作を有効にする場合はtrue。
 * @param closeButtonStyle 閉じるボタン要素へ渡すスタイル。
 * @param overlayBackgroundStyle 背景要素へ渡すスタイル。
 * @param cancelFunction キャンセル時の処理。
 * @param props 
 * @returns 
 */
const Popup = forwardRef<HTMLDivElement, PopupProps>(({showing, dispatch, width, isDefaultCloseOperationEnabled = true, closeButtonStyle, overlayBackgroundStyle, cancelFunction, style, ...props}, ref): ReactElement => {
    const overlayBackgroundInternalStyle: CSSProperties = {};
    overlayBackgroundInternalStyle.position = "fixed";
    overlayBackgroundInternalStyle.top = "0";
    overlayBackgroundInternalStyle.right = "0";
    overlayBackgroundInternalStyle.bottom = "0";
    overlayBackgroundInternalStyle.left = "0";
    overlayBackgroundInternalStyle.zIndex = "99999";
    overlayBackgroundInternalStyle.width = "100%";
    overlayBackgroundInternalStyle.height = "100%";
    overlayBackgroundInternalStyle.backgroundColor = "rgba(50, 50, 50, 0.98)";
    overlayBackgroundInternalStyle.display = "flex";
    overlayBackgroundInternalStyle.justifyContent = "center";
    overlayBackgroundInternalStyle.alignItems = "center";
    const popupStyle: CSSProperties = {};
    popupStyle.position = "relative";
    popupStyle.maxWidth = width;
    popupStyle.margin = "0 0.5em";
    popupStyle.borderRadius = "0.5em";
    popupStyle.backgroundColor = "rgba(255, 255, 255, 0.98)";
    if (isDefaultCloseOperationEnabled) {
        popupStyle.padding = "2em 1em 1em";
    } else {
        popupStyle.padding = "1em";
    }
    popupStyle.boxShadow = "0 0.5em 1em 0 rgba(0, 0, 0, 0.5)";
    popupStyle.pointerEvents = "auto";
    const closeButtonInternalStyle: CSSProperties = {};
    closeButtonInternalStyle.position = "absolute";
    closeButtonInternalStyle.top = "0.3em";
    closeButtonInternalStyle.right = "0.5em";
    closeButtonInternalStyle.textDecoration = "none";
    closeButtonInternalStyle.cursor = "pointer";
    const cancelEvent =  async () => {
        if (isDefaultCloseOperationEnabled === false) {
            return;
        }
        dispatch(false);
        if (cancelFunction) {
            try {
                await cancelFunction();
            } catch (error: any) {
                console.log(error);
            }
        }
    }
    return (
        <>
            {showing && (
                <div style={{...overlayBackgroundInternalStyle, ...overlayBackgroundStyle}} onClick={cancelEvent}>
                    <div style={{...popupStyle, ...style}} onClick={(e: MouseEvent) => {e.stopPropagation()}} ref={ref} {...props}>
                        {isDefaultCloseOperationEnabled && <a style={{...closeButtonInternalStyle, ...closeButtonStyle}} onClick={cancelEvent}>×</a>}
                        {props.children}
                    </div>
                </div>
            )}
        </>
    );
});
Popup.displayName = "Popup";
export default Popup;
