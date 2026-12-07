export interface AdminFormState {
  status: "idle" | "error";
  message?: string;
  issues?: string[];
}

export const idleFormState: AdminFormState = { status: "idle" };
