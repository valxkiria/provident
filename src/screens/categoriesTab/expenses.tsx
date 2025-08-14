import { Color } from "@/src/global/TailwindColors";
import { LinearGradient } from "expo-linear-gradient";

export default function ExpensesTab () {


    return (
        <LinearGradient
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
              colors={[Color.pink[50], "white", Color.pink[50]]}
            >
            </LinearGradient>
    )
}