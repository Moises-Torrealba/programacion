export default class Cl_mDato {
    private _cod: string = "";
    private _d1: number = 0;
    private _d2: number = 0;

    constructor({cod = "", d1 = 0, d2 = 0}) {
        this.cod = cod;
        this.d1 = d1;
        this.d2 = d2;
    }

    public promedio(): number {
        return (this._d1 + this._d2) / 2
    }

    public set cod(cod: string) {
        this._cod = cod;
    }

    public get cod():string {
        return this._cod;
    }

    public set d1(d1: number) {
        this._d1 = d1;
    }

    public get d1(): number {
        return this._d1;
    }

    public set d2(d2: number) {
        this._d2 = d2;
    }

    public get d2(): number {
        return this._d2;
    }
}