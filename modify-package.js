const fs = require('fs-extra');
const readline = require('readline');

const packageName = 'react-native-select-dropdown';

function removeLinesFromFile(filePath, lineNumbersToRemove) {
  const readStream = fs.createReadStream(filePath);
  const writeStream = fs.createWriteStream(`${filePath}.tmp`);
  const rl = readline.createInterface({
    input: readStream,
    output: writeStream,
  });

  let lineNumber = 1;

  rl.on('line', (line) => {
    if (!lineNumbersToRemove.includes(lineNumber)) {
      writeStream.write(`${line}\n`);
    }
    lineNumber++;
  });

  rl.on('close', () => {
    readStream.close();
    writeStream.close();
    fs.unlinkSync(filePath);
    fs.renameSync(`${filePath}.tmp`, filePath);
  });
}

const packagePath = `./node_modules/react-native-select-dropdown/src/helpers/deepSearchInArr.js`;
const lineNumbersToRemove = [33, 34]; // Replace this with the desired line numbers to remove

try {
  removeLinesFromFile(packagePath, lineNumbersToRemove);
} catch (err) {
  console.error(`Error modifying '${packageName}':`, err);
}
