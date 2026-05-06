import { View } from 'react-native';

export function ValuePropDots({ active }: { active: 0 | 1 | 2 }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {[0, 1, 2].map((i) => (
        <View
          key={i}
          style={{
            width: i === active ? 18 : 6,
            height: 6,
            borderRadius: 999,
            backgroundColor:
              i === active ? '#F2F2F0' : 'rgba(242,242,240,0.35)',
          }}
        />
      ))}
    </View>
  );
}
