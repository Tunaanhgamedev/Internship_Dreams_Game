export interface IState {
  readonly name: string;
  enter(): void;
  update(time: number, delta: number): void;
  exit(): void;
}

/**
 * Máy trạng thái hữu hạn (FSM) dùng chung cho Player và Boss.
 * Toàn bộ các trạng thái được đăng ký trước 1 lần; update() không tạo bất kỳ object mới nào.
 */
export class StateMachine {
  private readonly states = new Map<string, IState>();
  private currentState: IState | null = null;
  private isChangingState = false;
  private queuedStateName: string | null = null;

  public addState(state: IState): this {
    this.states.set(state.name, state);
    return this;
  }

  public get currentName(): string {
    return this.currentState ? this.currentState.name : '';
  }

  public setState(name: string): void {
    const next = this.states.get(name);
    if (!next) {
      return;
    }
    if (this.currentState && this.currentState.name === name) {
      return;
    }
    if (this.isChangingState) {
      this.queuedStateName = name;
      return;
    }

    this.isChangingState = true;
    if (this.currentState) {
      this.currentState.exit();
    }
    this.currentState = next;
    this.currentState.enter();
    this.isChangingState = false;

    if (this.queuedStateName !== null) {
      const pending = this.queuedStateName;
      this.queuedStateName = null;
      this.setState(pending);
    }
  }

  public update(time: number, delta: number): void {
    if (this.currentState) {
      this.currentState.update(time, delta);
    }
  }
}
