// Dynamic form fields for ingredients and instructions

var MAX_INGREDIENTS = 20;
var MAX_INSTRUCTIONS = 30;

document.addEventListener('DOMContentLoaded', function() {
    // Ingredients functionality
    var ingredientsContainer = document.getElementById('ingredients-container');
    var addIngredientBtn = document.getElementById('add-ingredient');
    
    if (addIngredientBtn) {
        addIngredientBtn.addEventListener('click', function() {
            addIngredient();
        });
    }
    
    if (ingredientsContainer) {
        ingredientsContainer.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-ingredient')) {
                removeIngredient(e.target);
            }
        });
    }
    
    // Instructions functionality  
    var instructionsContainer = document.getElementById('instructions-container');
    var addInstructionBtn = document.getElementById('add-instruction');
    
    if (addInstructionBtn) {
        addInstructionBtn.addEventListener('click', function() {
            addInstruction();
        });
    }
    
    if (instructionsContainer) {
        instructionsContainer.addEventListener('click', function(e) {
            var target = e.target;
            if (target.classList.contains('remove-instruction')) {
                removeInstruction(target);
            } else if (target.classList.contains('move-up')) {
                moveInstructionUp(target);
            } else if (target.classList.contains('move-down')) {
                moveInstructionDown(target);
            } else if (target.classList.contains('insert-step-below')) {
                insertStepBelow(target);
            }
        });
    }
    
    // Update instruction numbers on page load
    updateInstructionNumbers();
});

function addIngredient() {
    var container = document.getElementById('ingredients-container');
    
    var currentCount = container.children.length;
    if (currentCount >= MAX_INGREDIENTS) {
        // TODO(security): Replace alert with framework-native modal in production
        window.alert("Maximum " + MAX_INGREDIENTS + " ingredients allowed");
        return;
    }
    
    var ingredientDiv = document.createElement('div');
    ingredientDiv.className = 'ingredient-item mb-2';
    
    var inputGroup = document.createElement('div');
    inputGroup.className = 'input-group';
    
    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'form-control ingredient-input';
    input.placeholder = 'Enter ingredient...';
    input.required = true;
    
    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-outline-danger remove-ingredient';
    removeBtn.textContent = 'Remove';
    
    inputGroup.appendChild(input);
    inputGroup.appendChild(removeBtn);
    ingredientDiv.appendChild(inputGroup);
    container.appendChild(ingredientDiv);
}

function removeIngredient(button) {
    var ingredientItem = button.closest('.ingredient-item');
    var container = document.getElementById('ingredients-container');
    
    if (container.children.length > 1) {
        ingredientItem.remove();
    }
}

function createInstructionItem(stepNumber, value) {
    var instructionDiv = document.createElement('div');
    instructionDiv.className = 'instruction-item mb-2';
    
    var inputGroup = document.createElement('div');
    inputGroup.className = 'input-group';
    
    var stepSpan = document.createElement('span');
    stepSpan.className = 'input-group-text step-number';
    stepSpan.textContent = stepNumber;
    
    var textarea = document.createElement('textarea');
    textarea.className = 'form-control instruction-input';
    textarea.rows = 2;
    textarea.placeholder = 'Enter instruction step...';
    textarea.required = true;
    if (value) {
        textarea.value = value;
    }
    
    var btnGroupVertical = document.createElement('div');
    btnGroupVertical.className = 'btn-group-vertical instruction-btn-group';
    
    var moveUpBtn = document.createElement('button');
    moveUpBtn.type = 'button';
    moveUpBtn.className = 'btn btn-outline-secondary btn-sm move-up';
    moveUpBtn.title = 'Move up';
    moveUpBtn.textContent = '▲';
    
    var moveDownBtn = document.createElement('button');
    moveDownBtn.type = 'button';
    moveDownBtn.className = 'btn btn-outline-secondary btn-sm move-down';
    moveDownBtn.title = 'Move down';
    moveDownBtn.textContent = '▼';
    
    btnGroupVertical.appendChild(moveUpBtn);
    btnGroupVertical.appendChild(moveDownBtn);
    
    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-outline-danger remove-instruction';
    removeBtn.textContent = '✕';
    
    inputGroup.appendChild(stepSpan);
    inputGroup.appendChild(textarea);
    inputGroup.appendChild(btnGroupVertical);
    inputGroup.appendChild(removeBtn);
    
    var insertBtn = document.createElement('button');
    insertBtn.type = 'button';
    insertBtn.className = 'btn btn-outline-success btn-sm insert-step-below mt-1';
    insertBtn.textContent = '+ Insert step below';
    
    instructionDiv.appendChild(inputGroup);
    instructionDiv.appendChild(insertBtn);
    
    return instructionDiv;
}

function addInstruction() {
    var container = document.getElementById('instructions-container');
    
    var currentCount = container.children.length;
    if (currentCount >= MAX_INSTRUCTIONS) {
        // TODO(security): Replace alert with framework-native modal in production
        window.alert("Maximum " + MAX_INSTRUCTIONS + " steps allowed");
        return;
    }
    
    var nextNumber = currentCount + 1;
    var newItem = createInstructionItem(nextNumber, '');
    container.appendChild(newItem);
    
    // Focus the new textarea
    var newTextarea = newItem.querySelector('.instruction-input');
    if (newTextarea) {
        newTextarea.focus();
    }
}

function insertStepBelow(button) {
    var container = document.getElementById('instructions-container');
    var currentCount = container.children.length;
    
    if (currentCount >= MAX_INSTRUCTIONS) {
        // TODO(security): Replace alert with framework-native modal in production
        window.alert("Maximum " + MAX_INSTRUCTIONS + " steps allowed");
        return;
    }
    
    var currentItem = button.closest('.instruction-item');
    var newItem = createInstructionItem(0, '');
    
    // Insert after current item
    currentItem.after(newItem);
    
    // Renumber all steps
    updateInstructionNumbers();
    
    // Focus the new textarea
    var newTextarea = newItem.querySelector('.instruction-input');
    if (newTextarea) {
        newTextarea.focus();
    }
}

function removeInstruction(button) {
    var instructionItem = button.closest('.instruction-item');
    var container = document.getElementById('instructions-container');
    
    if (container.children.length > 1) {
        instructionItem.remove();
        updateInstructionNumbers();
    }
}

function moveInstructionUp(button) {
    var instructionItem = button.closest('.instruction-item');
    var container = document.getElementById('instructions-container');
    var prevSibling = instructionItem.previousElementSibling;
    
    if (prevSibling) {
        container.insertBefore(instructionItem, prevSibling);
        updateInstructionNumbers();
    }
}

function moveInstructionDown(button) {
    var instructionItem = button.closest('.instruction-item');
    var container = document.getElementById('instructions-container');
    var nextSibling = instructionItem.nextElementSibling;
    
    if (nextSibling) {
        container.insertBefore(nextSibling, instructionItem);
        updateInstructionNumbers();
    }
}

function updateInstructionNumbers() {
    var container = document.getElementById('instructions-container');
    if (!container) return;
    
    var instructionItems = container.querySelectorAll('.instruction-item');
    instructionItems.forEach(function(item, index) {
        var numberSpan = item.querySelector('.step-number');
        if (numberSpan) {
            numberSpan.textContent = index + 1;
        }
    });
}
