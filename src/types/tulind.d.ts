declare module "tulind" {
  const tulind: {
    indicators: {
      [key: string]: {
        indicator: (
          inputs: number[][],
          options: number[],
          callback: (
            err: Error | null,
            results: number[][]
          ) => void
        ) => void;
      };
    };
  };

  export default tulind;
}
