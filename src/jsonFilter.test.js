function removeUnwantedKeysFromJsonArray(addressesJson, wantedKeys) {
  let addressesList = addressesJson['addresses']
  let finalAddressesList = []
  for (let address of addressesList) {
    // eslint-disable-next-line no-unused-vars
    for (const [key, value] of Object.entries(address)) {
      if (!wantedKeys.includes(key)) {
        delete address[key]
      }
    }
    finalAddressesList.push(address)
  }

  return finalAddressesList
}

describe('Array Operations', () => {
  let addressesJson = {
    addresses: [
      {
        displayName: 'SC0-MOC000000000000',
        nbnLocationId: 'MOC000000000000',
        gnafId: 'GNAF-000',
        formattedAddress: '000 / 99 Fibre SC0 ST, MOCKINYA VIC',
        copperBandwidth: '',
        description: ''
      },
      {
        displayName: 'SC1-MOC000000000001',
        nbnLocationId: 'MOC000000000001',
        gnafId: 'GNAF-001',
        formattedAddress: '001 / 99 Fibre SC1 ST, MOCKINYA VIC',
        copperBandwidth: '',
        description: ''
      }
    ]
  }

  test('array type checking', () => {
    let wantedKeys = ['nbnLocationId', 'formattedAddress']
    expect(
      removeUnwantedKeysFromJsonArray(addressesJson, wantedKeys)
    ).toStrictEqual([
      {
        nbnLocationId: 'MOC000000000000',
        formattedAddress: '000 / 99 Fibre SC0 ST, MOCKINYA VIC'
      },
      {
        nbnLocationId: 'MOC000000000001',
        formattedAddress: '001 / 99 Fibre SC1 ST, MOCKINYA VIC'
      }
    ])
  })
})
