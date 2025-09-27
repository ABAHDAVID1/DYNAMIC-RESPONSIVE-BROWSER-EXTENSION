'use strict';
/*extensionLightDarkContainer*/
const lightMode = document.getElementById('lightMode');
const darkMode = document.getElementById('darkMode');
const extensionLightDarkContainer = document.getElementById('extensionLightDarkContainer');
const darkLogo = document.getElementById('darkLogo');
const lighLogo = document.getElementById('lightLogo');
const extensionText = document.getElementById('extensionText');
const extensionList = document.getElementById('extensionList');
const all = document.getElementById('all');
const active = document.getElementById('active');
const inactive = document.getElementById('inactive');
const devLens = document.getElementById('devLens');
const styleSpy = document.getElementById('styleSpy');
const speedBoost = document.getElementById('speedBoost');
const jsonWizard = document.getElementById('jsonWizard');
const tabMasterPro = document.getElementById('tabMasterPro');
const viewportBuddy = document.getElementById('viewportBuddy');
const markupNotes = document.getElementById('markupNotes');
const gridGuides = document.getElementById('gridGuides');
const palettePicker = document.getElementById('palettePicker');
const linkChecker = document.getElementById('linkChecker');
const domsnapShot = document.getElementById('domsnapShot');
const consolePlus = document.getElementById('consolePlus');
const contentText = document.getElementsByClassName('contentText');
const removeBtn = document.getElementsByClassName('remove');
const contentParagraph = document.getElementsByClassName('contentParagraph');

all.addEventListener('click', () => {
  devLens.style.display = 'block';
  styleSpy.style.display = 'block';
  speedBoost.style.display = 'block';
  jsonWizard.style.display = 'block';
  tabMasterPro.style.display = 'block';
  viewportBuddy.style.display = 'block';
  markupNotes.style.display = 'block';
  gridGuides.style.display = 'block';
  palettePicker.style.display = 'block';
  linkChecker.style.display = 'block';
  domsnapShot.style.display = 'block';
  consolePlus.style.display = 'block';
});

active.addEventListener('click', () => {
  devLens.style.display = 'block';
  styleSpy.style.display = 'block';
  speedBoost.style.display = 'none';
  jsonWizard.style.display = 'block';
  tabMasterPro.style.display = 'block';
  viewportBuddy.style.display = 'none';
  markupNotes.style.display = 'block';
  gridGuides.style.display = 'none';
  palettePicker.style.display = 'block';
  linkChecker.style.display = 'block';
  domsnapShot.style.display = 'none';
  consolePlus.style.display = 'block';
});

inactive.addEventListener('click', () => {
  devLens.style.display = 'none';
  styleSpy.style.display = 'none';
  jsonWizard.style.display = 'none';
  speedBoost.style.display = 'block';
  tabMasterPro.style.display = 'none';
  viewportBuddy.style.display = 'block';
  markupNotes.style.display = 'none';
  gridGuides.style.display = 'block';
  palettePicker.style.display = 'none';
  linkChecker.style.display = 'none';
  domsnapShot.style.display = 'block';
  consolePlus.style.display = 'none';
});

lightMode.addEventListener('click', () => {
  devLens.style.backgroundColor = 'white';
  devLens.style.border = '1px solid gray';

  styleSpy.style.backgroundColor = 'white';
  styleSpy.style.border = '1px solid gray';

  speedBoost.style.backgroundColor = 'white';
  speedBoost.style.border = '1px solid gray';

  jsonWizard.style.backgroundColor = 'white';
  jsonWizard.style.border = '1px solid gray';

  tabMasterPro.style.backgroundColor = 'white';
  tabMasterPro.style.border = '1px solid gray';

  viewportBuddy.style.backgroundColor = 'white';
  viewportBuddy.style.border = '1px solid gray';

  markupNotes.style.backgroundColor = 'white';
  markupNotes.style.border = '1px solid gray';

  gridGuides.style.backgroundColor = 'white';
  gridGuides.style.border = '1px solid gray';

  palettePicker.style.backgroundColor = 'white';
  palettePicker.style.border = '1px solid gray';

  linkChecker.style.backgroundColor = 'white';
  linkChecker.style.border = '1px solid gray';

  domsnapShot.style.backgroundColor = 'white';
  domsnapShot.style.border = '1px solid gray';


  consolePlus.style.backgroundColor = 'white';
  consolePlus.style.border = '1px solid gray';

  for (let i = 0; i < removeBtn.length; i++) {
    removeBtn[i].style.color = 'hsl(226, 25%, 17%)';
  }
  for (let i = 0; i < contentParagraph.length; i++) {
    contentParagraph[i].style.color = 'gray';
  }
  for (let i = 0; i < contentText.length; i++) {
    contentText[i].style.color = 'hsl(226, 25%, 17%)';
  }
  lightMode.style.display = 'none';
  darkMode.style.display = 'block';
  lighLogo.style.display = 'none';
  darkLogo.style.display = 'block';
  extensionText.style.color = ' hsl(226, 25%, 17%)';
  extensionLightDarkContainer.style.backgroundColor = 'white';
  extensionLightDarkContainer.style.boxShadow = '3px 3px 5px hsl(226, 25%, 17%)';
  document.body.style.background = 'linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%)';

  inactive.style.backgroundColor = 'white';
  inactive.style.color = 'hsl(226, 25%, 17%)';

  all.style.backgroundColor = 'white';
  all.style.color = 'hsl(226, 25%, 17%)';

  active.style.backgroundColor = 'white';
  active.style.color = 'hsl(226, 25%, 17%)';

  inactive.addEventListener('click', () => {
    inactive.style.backgroundColor = 'hsl(3, 71%, 56%)';
    inactive.style.color = 'white';

    all.style.backgroundColor = 'white';
    all.style.color = 'hsl(226, 25%, 17%)';

    active.style.backgroundColor = 'white';
    active.style.color = 'hsl(226, 25%, 17%)';
  });

  active.addEventListener('click', () => {
    active.style.backgroundColor = 'hsl(3, 71%, 56%)';
    active.style.color = 'white';

    all.style.backgroundColor = 'white';
    all.style.color = 'hsl(226, 25%, 17%)';

    inactive.style.backgroundColor = 'white';
    inactive.style.color = 'hsl(226, 25%, 17%)';
  });

  all.addEventListener('click', () => {
    inactive.style.backgroundColor = 'white';
    inactive.style.color = 'hsl(226, 25%, 17%)';

    all.style.backgroundColor = 'hsl(3, 71%, 56%)';
    all.style.color = 'white';

    active.style.backgroundColor = 'white';
    active.style.color = 'hsl(226, 25%, 17%)';
  });
});

darkMode.addEventListener('click', () => {
  devLens.style.backgroundColor = 'hsl(226, 25%, 17%)';
  devLens.style.border = '1px solid white';

  styleSpy.style.backgroundColor = 'hsl(226, 25%, 17%)';
  styleSpy.style.border = '1px solid white';

  speedBoost.style.backgroundColor = 'hsl(226, 25%, 17%)';
  speedBoost.style.border = '1px solid white';

  jsonWizard.style.backgroundColor = 'hsl(226, 25%, 17%)';
  jsonWizard.style.border = '1px solid white';

  tabMasterPro.style.backgroundColor = 'hsl(226, 25%, 17%)';
  tabMasterPro.style.border = '1px solid white';

  viewportBuddy.style.backgroundColor = 'hsl(226, 25%, 17%)';
  viewportBuddy.style.border = '1px solid white';

  markupNotes.style.backgroundColor = 'hsl(226, 25%, 17%)';
  markupNotes.style.border = '1px solid white';

  gridGuides.style.backgroundColor = 'hsl(226, 25%, 17%)';
  gridGuides.style.border = '1px solid white';

  palettePicker.style.backgroundColor = 'hsl(226, 25%, 17%)';
  palettePicker.style.border = '1px solid white';

  linkChecker.style.backgroundColor = 'hsl(226, 25%, 17%)';
  linkChecker.style.border = '1px solid white';

  domsnapShot.style.backgroundColor = 'hsl(226, 25%, 17%)';
  domsnapShot.style.border = '1px solid white';

  consolePlus.style.backgroundColor = 'hsl(226, 25%, 17%)';
  consolePlus.style.border = '1px solid white';
  for (let i = 0; i < removeBtn.length; i++) {
    removeBtn[i].style.color = 'white';
  }
  for (let i = 0; i < contentParagraph.length; i++) {
    contentParagraph[i].style.color = 'gray';
  }
  for (let i = 0; i < contentText.length; i++) {
    contentText[i].style.color = 'white';
  }

  darkMode.style.display = 'none';
  lightMode.style.display = 'block';
  lighLogo.style.display = 'block';
  extensionText.style.color = 'white';
  extensionLightDarkContainer.style.backgroundColor = 'hsl(226, 25%, 17%)';
  extensionLightDarkContainer.style.boxShadow = 'none';
  darkLogo.style.display = 'none';
  document.body.style.background = 'linear-gradient(180deg, #040918 0%, #091540 100%)';

  all.style.backgroundColor = 'hsl(226, 25%, 17%)';
  all.style.color = 'white';

  active.style.backgroundColor = 'hsl(226, 25%, 17%)';
  active.style.color = 'white';

  inactive.style.backgroundColor = 'hsl(226, 25%, 17%)';
  inactive.style.color = 'white';

  inactive.addEventListener('click', () => {
    inactive.style.backgroundColor = 'hsl(3, 71%, 56%)';
    inactive.style.color = 'hsl(226, 25%, 17%)';

    all.style.backgroundColor = 'hsl(226, 25%, 17%)';
    all.style.color = 'white';

    active.style.backgroundColor = 'hsl(226, 25%, 17%)';
    active.style.color = 'white';
  });

  active.addEventListener('click', () => {
    active.style.backgroundColor = 'hsl(3, 71%, 56%)';
    active.style.color = 'hsl(226, 25%, 17%)';

    all.style.backgroundColor = 'hsl(226, 25%, 17%)';
    all.style.color = 'white';

    inactive.style.backgroundColor = 'hsl(226, 25%, 17%)';
    inactive.style.color = 'white';
  });

  all.addEventListener('click', () => {
    inactive.style.backgroundColor = 'hsl(226, 25%, 17%)';
    inactive.style.color = 'white';

    all.style.backgroundColor = 'hsl(3, 71%, 56%)';
    all.style.color = 'hsl(226, 25%, 17%)';

    active.style.backgroundColor = 'hsl(226, 25%, 17%)';
    active.style.color = 'white';
  });
});

