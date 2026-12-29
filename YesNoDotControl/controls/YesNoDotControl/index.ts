
import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class YesNoDotControl implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private container!: HTMLDivElement;
    private dotElement!: HTMLSpanElement;

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this.container = container;

        this.dotElement = document.createElement("span");

        this.dotElement.style.display = "inline-block";
        this.dotElement.style.width = "12px";
        this.dotElement.style.height = "12px";
        this.dotElement.style.borderRadius = "50%";
        this.dotElement.style.margin = "4px";
        this.dotElement.style.verticalAlign = "middle";

        this.container.appendChild(this.dotElement);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        const value = context.parameters.value.raw;

        if (value === true) {
            this.dotElement.style.backgroundColor = "#28a745";
            this.dotElement.title = "Yes";
        } else if (value === false) {
            this.dotElement.style.backgroundColor = "#dc3545";
            this.dotElement.title = "No";
        } else {
            this.dotElement.style.backgroundColor = "#808080";
            this.dotElement.title = "Not Set";
        }
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // No additional cleanup required.
    }
}
