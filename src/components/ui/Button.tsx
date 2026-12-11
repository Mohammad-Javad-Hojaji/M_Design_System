import type React from "react"
import styled from "./Button.module.css"
import "./Button.module.css"
type Tvariant = 'success' | 'danger' | "warning" | "primary" | "secondary" | "dark" | "light"  | undefined
type AllButton = IButton & React.ComponentProps<"button">
type ButtonSize = 'sm' | 'md' | 'lg';
interface IButton {
    children: React.ReactNode,
    disabled?: boolean
    variant?: Tvariant;
    Buttonsize:ButtonSize
}
function checkSize(size:ButtonSize) {
    if (size=='sm') {
        return {padding: "py-4 px-6",fontSize:"var(--font-size-sm)",fontWeight:"var(--font-weight-medium)"}
    }
    else if (size=="md") {
        return {padding: "py-6 px-8",fontSize:"var(--font-size-md)",fontWeight:"var(--font-weight-medium)",letterSpacing:"var(--letter-spacing-wide)"}
    }
    else if(size=="lg"){
        return {padding: "py-8 px-12",fontSize:"var(--font-size-lg)",fontWeight:"var(--font-weight-bold)",letterSpacing:"var(--letter-spacing-wide)"}
    }
}
function checkVariant(variant: Tvariant) {
    if (variant == "danger") {
        return { backgroundColor: "var(--color-danger)", color: "var( --lightBlue)", }
    }
    else if (variant == "primary") {
        return { backgroundColor: "var(--color-primary)", color: "var( --lightBlue)" }
    }
    else if (variant == 'secondary') {
        return { backgroundColor: "var(--color-secondary)", color: "var( --lightBlue)" }
    }
    else if (variant == "dark") {
        return { backgroundColor: "var(--color-dark)", color: "var( --lightBlue)" }
    }
    else if (variant == "light") {
        return { backgroundColor: "var(  --color-light)", color: "var(--color-dark)" }
    }
    else if (variant == "success") {
        return { backgroundColor: "var(--color-success)", color: "var( --lightBlue)" }
    }
    else if (variant == "warning") {
        return { backgroundColor: "var(--color-warning)", color: "var( --lightBlue)" }
    }

}
export default function Button({ children, disabled = false, variant,Buttonsize, style,className, ...another }: AllButton) {
    return (
        <button  className={className+" rounded-2xl"+" "+checkSize(Buttonsize as ButtonSize)?.padding} disabled={disabled} style={{...style , ...checkVariant(variant),...checkSize(Buttonsize as ButtonSize)} }  {...another} >
            {children}
        </button>
    )
}
