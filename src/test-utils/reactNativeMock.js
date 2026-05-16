const React = require("react");

const createHost = (name) => {
  const Host = (props) =>
    React.createElement(name, props, props.children);
  Host.displayName = name;
  return Host;
};

const renderListSlot = (slot) => {
  if (!slot) {
    return null;
  }
  if (React.isValidElement(slot)) {
    return slot;
  }
  return React.createElement(slot);
};

const MockFlatList = ({
  data = [],
  renderItem,
  keyExtractor,
  ListEmptyComponent,
  ListHeaderComponent,
}) => {
  const header = renderListSlot(ListHeaderComponent);

  if (!data.length) {
    return React.createElement(
      "FlatList",
      null,
      header,
      renderListSlot(ListEmptyComponent),
    );
  }

  return React.createElement(
    "FlatList",
    null,
    header,
    data.map((item, index) =>
      React.createElement(
        React.Fragment,
        { key: keyExtractor ? keyExtractor(item, index) : String(index) },
        renderItem({ item, index }),
      ),
    ),
  );
};

const MockModal = ({ visible, children, ...props }) =>
  visible ? React.createElement("Modal", props, children) : null;

const AnimatedValue = function AnimatedValue(initial) {
  this._value = initial;
};

AnimatedValue.prototype.interpolate = () => 0;

module.exports = {
  Platform: { OS: "ios", select: (options) => options.ios ?? options.default },
  StyleSheet: {
    create: (styles) => styles,
    flatten: (style) => style,
    compose: (...styles) => Object.assign({}, ...styles),
    hairlineWidth: 1,
    absoluteFillObject: {},
  },
  View: createHost("View"),
  Text: createHost("Text"),
  Pressable: createHost("Pressable"),
  TouchableOpacity: createHost("TouchableOpacity"),
  ScrollView: createHost("ScrollView"),
  TextInput: createHost("TextInput"),
  Image: createHost("Image"),
  Switch: createHost("Switch"),
  ActivityIndicator: createHost("ActivityIndicator"),
  FlatList: MockFlatList,
  Modal: MockModal,
  Alert: {
    alert: jest.fn(),
  },
  Animated: {
    View: createHost("Animated.View"),
    Text: createHost("Animated.Text"),
    Value: AnimatedValue,
    timing: jest.fn(() => ({ start: jest.fn((cb) => cb && cb()) })),
    parallel: jest.fn(() => ({ start: jest.fn((cb) => cb && cb()) })),
    sequence: jest.fn(() => ({ start: jest.fn((cb) => cb && cb()) })),
  },
  useColorScheme: jest.fn(() => "light"),
  Dimensions: {
    get: jest.fn(() => ({ width: 375, height: 812 })),
  },
};
