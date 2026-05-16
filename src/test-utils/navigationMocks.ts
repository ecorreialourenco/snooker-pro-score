export const mockNavigate = jest.fn();
export const mockGoBack = jest.fn();

export const resetNavigationMocks = () => {
  mockNavigate.mockClear();
  mockGoBack.mockClear();
};
